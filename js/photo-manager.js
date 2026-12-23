/* ============================================================
   ViZion — Photo Manager
   Gère la capture photo (caméra + galerie), le stockage
   IndexedDB et l'affichage des miniatures.
============================================================ */

window.PhotoManager = (function () {

    var DB_NAME = "vizion-photos";
    var DB_VERSION = 2;
    var STORE_NAME = "photos";
    var ARCHIVE_STORE_NAME = "photos_archive";
    var MAX_WIDTH = 1600;       // compression image pleine
    var THUMB_WIDTH = 300;      // miniature
    var JPEG_QUALITY = 0.8;

    var _db = null;

    /* =========================
       IndexedDB
    ========================= */

    function openDB() {
        if (_db) return Promise.resolve(_db);
        return new Promise(function (resolve, reject) {
            var req = indexedDB.open(DB_NAME, DB_VERSION);
            req.onupgradeneeded = function (e) {
                var db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: "key" });
                }
                if (!db.objectStoreNames.contains(ARCHIVE_STORE_NAME)) {
                    var archiveStore = db.createObjectStore(ARCHIVE_STORE_NAME, { keyPath: "archiveKey" });
                    archiveStore.createIndex("by_buildingId", "buildingId", { unique: false });
                }
            };
            req.onsuccess = function (e) {
                _db = e.target.result;
                resolve(_db);
            };
            req.onerror = function () { reject(req.error); };
        });
    }

    function savePhoto(key, blob, thumbnail) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE_NAME, "readwrite");
                tx.objectStore(STORE_NAME).put({
                    key: key,
                    blob: blob,
                    thumbnail: thumbnail,
                    timestamp: Date.now()
                });
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    function loadThumbnail(key) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE_NAME, "readonly");
                var req = tx.objectStore(STORE_NAME).get(key);
                req.onsuccess = function () {
                    resolve(req.result ? req.result.thumbnail : null);
                };
                req.onerror = function () { reject(req.error); };
            });
        });
    }

    function deletePhoto(key) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE_NAME, "readwrite");
                tx.objectStore(STORE_NAME).delete(key);
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Déplace la photo (si elle existe) de oldKey vers newKey — utilisé quand
    // l'utilisateur renomme un équipement libre dont la clé photo est
    // construite à partir de son nom.
    function renamePhotoKey(oldKey, newKey) {
        if (oldKey === newKey) return Promise.resolve();
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE_NAME, "readwrite");
                var store = tx.objectStore(STORE_NAME);
                var getReq = store.get(oldKey);
                getReq.onsuccess = function () {
                    var record = getReq.result;
                    if (record) {
                        record.key = newKey;
                        store.put(record);
                        store.delete(oldKey);
                    }
                };
                getReq.onerror = function () { reject(getReq.error); };
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    /* =========================
       Archive par bâtiment
       Le store "photos" représente toujours le bâtiment actif ;
       "photos_archive" conserve les photos des autres bâtiments.
    ========================= */

    function getAllPhotos() {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
                req.onsuccess = function () { resolve(req.result || []); };
                req.onerror = function () { reject(req.error); };
            });
        });
    }

    // Supprime du store actif toutes les photos dont la clé commence par "<prefix>_"
    // (ex: "hebergements_") — utilisé quand un secteur entier est supprimé.
    function deletePhotosByPrefix(prefix) {
        return getAllPhotos().then(function (photos) {
            var matching = photos.filter(function (photo) {
                return photo.key.indexOf(prefix + "_") === 0;
            });
            if (!matching.length) return;
            return openDB().then(function (db) {
                return new Promise(function (resolve, reject) {
                    var tx = db.transaction(STORE_NAME, "readwrite");
                    var store = tx.objectStore(STORE_NAME);
                    matching.forEach(function (photo) { store.delete(photo.key); });
                    tx.oncomplete = function () { resolve(); };
                    tx.onerror = function () { reject(tx.error); };
                });
            });
        });
    }

    function clearPhotos() {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE_NAME, "readwrite");
                tx.objectStore(STORE_NAME).clear();
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Déplace tout le store actif vers l'archive, tagué buildingId, puis vide le store actif.
    function archivePhotosForBuilding(buildingId) {
        return getAllPhotos().then(function (photos) {
            if (!photos.length) return clearPhotos();
            return openDB().then(function (db) {
                return new Promise(function (resolve, reject) {
                    var tx = db.transaction(ARCHIVE_STORE_NAME, "readwrite");
                    var store = tx.objectStore(ARCHIVE_STORE_NAME);
                    photos.forEach(function (photo) {
                        store.put({
                            archiveKey: buildingId + "::" + photo.key,
                            buildingId: buildingId,
                            key: photo.key,
                            blob: photo.blob,
                            thumbnail: photo.thumbnail,
                            timestamp: photo.timestamp
                        });
                    });
                    tx.oncomplete = function () { resolve(); };
                    tx.onerror = function () { reject(tx.error); };
                });
            }).then(clearPhotos);
        });
    }

    // Lit l'archive d'un bâtiment sans toucher au store actif (utilisé pour l'export du rapport).
    function getArchivedPhotosForBuilding(buildingId) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var index = db.transaction(ARCHIVE_STORE_NAME, "readonly")
                    .objectStore(ARCHIVE_STORE_NAME).index("by_buildingId");
                var req = index.getAll(buildingId);
                req.onsuccess = function () { resolve(req.result || []); };
                req.onerror = function () { reject(req.error); };
            });
        });
    }

    // Supprime définitivement l'archive d'un bâtiment (utilisé quand le bâtiment lui-même est supprimé).
    function deleteArchivedPhotosForBuilding(buildingId) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(ARCHIVE_STORE_NAME, "readwrite");
                var index = tx.objectStore(ARCHIVE_STORE_NAME).index("by_buildingId");
                var req = index.openCursor(IDBKeyRange.only(buildingId));
                req.onsuccess = function (e) {
                    var cursor = e.target.result;
                    if (cursor) {
                        cursor.delete();
                        cursor.continue();
                    }
                };
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Photo rangée directement dans l'archive sous un identifiant de "casier"
    // arbitraire (ex: "plans_3" pour les plans d'évacuation de l'hôtel 3) : elle
    // n'est jamais échangée avec le store actif et suit donc l'hôtel, pas le
    // bâtiment ouvert. Sauvegardes et restaurations la couvrent déjà (store
    // photos_archive).
    function putArchivedPhoto(bucketId, key, blob, thumbnail) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(ARCHIVE_STORE_NAME, "readwrite");
                tx.objectStore(ARCHIVE_STORE_NAME).put({
                    archiveKey: bucketId + "::" + key,
                    buildingId: bucketId,
                    key: key,
                    blob: blob,
                    thumbnail: thumbnail || null,
                    timestamp: Date.now()
                });
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    function getArchivedPhoto(bucketId, key) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var req = db.transaction(ARCHIVE_STORE_NAME, "readonly")
                    .objectStore(ARCHIVE_STORE_NAME).get(bucketId + "::" + key);
                req.onsuccess = function () { resolve(req.result ? req.result.blob : null); };
                req.onerror = function () { reject(req.error); };
            });
        });
    }

    function deleteArchivedPhoto(bucketId, key) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(ARCHIVE_STORE_NAME, "readwrite");
                tx.objectStore(ARCHIVE_STORE_NAME).delete(bucketId + "::" + key);
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Vide entièrement le store actif ET l'archive (remise à zéro complète, tous bâtiments confondus).
    function clearAllPhotosAndArchive() {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction([STORE_NAME, ARCHIVE_STORE_NAME], "readwrite");
                tx.objectStore(STORE_NAME).clear();
                tx.objectStore(ARCHIVE_STORE_NAME).clear();
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Réinjecte l'archive d'un bâtiment dans le store actif (le store actif est vide à cet instant).
    function restorePhotosForBuilding(buildingId) {
        return getArchivedPhotosForBuilding(buildingId).then(function (archived) {
            if (!archived.length) return;
            return openDB().then(function (db) {
                return new Promise(function (resolve, reject) {
                    var tx = db.transaction(STORE_NAME, "readwrite");
                    var store = tx.objectStore(STORE_NAME);
                    archived.forEach(function (photo) {
                        store.put({
                            key: photo.key,
                            blob: photo.blob,
                            thumbnail: photo.thumbnail,
                            timestamp: photo.timestamp
                        });
                    });
                    tx.oncomplete = function () { resolve(); };
                    tx.onerror = function () { reject(tx.error); };
                });
            });
        });
    }

    // Lit toutes les photos (store actif + archive) pour une sauvegarde complète.
    function exportAllPhotoRecords() {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction([STORE_NAME, ARCHIVE_STORE_NAME], "readonly");
                var active = [];
                var archived = [];
                tx.objectStore(STORE_NAME).getAll().onsuccess = function (e) { active = e.target.result || []; };
                tx.objectStore(ARCHIVE_STORE_NAME).getAll().onsuccess = function (e) { archived = e.target.result || []; };
                tx.oncomplete = function () {
                    resolve(
                        active.map(function (p) {
                            return { store: "photos", key: p.key, blob: p.blob, thumbnail: p.thumbnail, timestamp: p.timestamp };
                        }).concat(archived.map(function (p) {
                            return { store: "photos_archive", key: p.key, buildingId: p.buildingId, blob: p.blob, thumbnail: p.thumbnail, timestamp: p.timestamp };
                        }))
                    );
                };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Écrit un lot d'enregistrements photo (store actif ou archive selon record.store)
    // SANS rien effacer : permet de restaurer une grosse sauvegarde par lots, sans
    // garder toutes les photos en mémoire d'un coup.
    function putPhotoRecords(records) {
        return openDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction([STORE_NAME, ARCHIVE_STORE_NAME], "readwrite");
                var activeStore = tx.objectStore(STORE_NAME);
                var archiveStore = tx.objectStore(ARCHIVE_STORE_NAME);
                (records || []).forEach(function (record) {
                    if (record.store === "photos_archive") {
                        archiveStore.put({
                            archiveKey: record.buildingId + "::" + record.key,
                            buildingId: record.buildingId,
                            key: record.key,
                            blob: record.blob,
                            thumbnail: record.thumbnail,
                            timestamp: record.timestamp
                        });
                    } else {
                        activeStore.put({
                            key: record.key,
                            blob: record.blob,
                            thumbnail: record.thumbnail,
                            timestamp: record.timestamp
                        });
                    }
                });
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }

    // Remplace tout le contenu photo (store actif + archive) par les enregistrements fournis
    // (utilisé pour restaurer une sauvegarde complète). N'importe jamais de manière partielle :
    // les deux stores sont d'abord vidés.
    function importAllPhotoRecords(records) {
        return clearAllPhotosAndArchive().then(function () {
            return putPhotoRecords(records);
        });
    }

    /* =========================
       Image processing
    ========================= */

    function resizeImage(file, maxW, quality) {
        return new Promise(function (resolve) {
            var reader = new FileReader();
            reader.onload = function (e) {
                var img = new Image();
                img.onload = function () {
                    var w = img.width;
                    var h = img.height;
                    if (w > maxW) {
                        h = Math.round(h * maxW / w);
                        w = maxW;
                    }
                    var canvas = document.createElement("canvas");
                    canvas.width = w;
                    canvas.height = h;
                    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
                    canvas.toBlob(function (blob) {
                        resolve(blob);
                    }, "image/jpeg", quality);
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    function generateThumbnail(file) {
        return resizeImage(file, THUMB_WIDTH, 0.7).then(function (blob) {
            return new Promise(function (resolve) {
                var reader = new FileReader();
                reader.onload = function (e) { resolve(e.target.result); };
                reader.readAsDataURL(blob);
            });
        });
    }

    /* =========================
       Widget HTML
    ========================= */

    function createPhotoWidget(photoKey) {
        return '<div class="photo-widget" data-photo-key="' + photoKey + '">' +
            '<div class="photo-widget-preview hidden">' +
                '<img class="photo-widget-thumb" src="" alt="Photo">' +
                '<button type="button" class="photo-widget-delete" aria-label="Supprimer la photo">✕</button>' +
            '</div>' +
            '<div class="photo-widget-capture-group">' +
                '<label class="photo-widget-capture">' +
                    '<input type="file" accept="image/*" capture="environment" class="photo-widget-input">' +
                    '<span class="photo-widget-label">📷 Prendre une photo</span>' +
                '</label>' +
                '<label class="photo-widget-capture">' +
                    '<input type="file" accept="image/*" class="photo-widget-input">' +
                    '<span class="photo-widget-label">🖼️ Galerie</span>' +
                '</label>' +
            '</div>' +
        '</div>';
    }

    // Groupe de plusieurs photos pour une même entrée (ex: éclairage LED —
    // photo d'une dalle ET d'une lampe). La 1ère photo garde la clé de base
    // (compatibilité avec les photos déjà enregistrées avant l'ajout du
    // multi-photo) ; les suivantes utilisent "<baseKey>_photoN". Le nombre de
    // clichés déjà présents est déterminé au rendu (voir renderMultiPhotoSlots),
    // pas stocké côté fiche.
    function createMultiPhotoWidget(baseKey) {
        return '<div class="multi-photo-widget" data-base-key="' + baseKey + '"></div>';
    }

    function renderMultiPhotoSlots(group) {
        var baseKey = group.getAttribute("data-base-key");
        var prefix = baseKey + "_photo";

        return getAllPhotos().then(function (photos) {

            var maxIndex = 1;
            photos.forEach(function (p) {
                if (p.key.indexOf(prefix) === 0) {
                    var n = parseInt(p.key.slice(prefix.length), 10);
                    if (!isNaN(n) && n > maxIndex) maxIndex = n;
                }
            });

            group.innerHTML = "";

            for (var i = 1; i <= maxIndex; i++) {
                var item = document.createElement("div");
                item.className = "multi-photo-item";
                item.innerHTML = createPhotoWidget(i === 1 ? baseKey : baseKey + "_photo" + i);
                group.appendChild(item);
            }

            if (maxIndex < 6) {
                var addBtn = document.createElement("button");
                addBtn.type = "button";
                addBtn.className = "add-row-button add-photo-slot-btn";
                addBtn.textContent = "+ Ajouter une photo";
                group.appendChild(addBtn);

                addBtn.addEventListener("click", function () {
                    maxIndex++;
                    var item = document.createElement("div");
                    item.className = "multi-photo-item";
                    item.innerHTML = createPhotoWidget(baseKey + "_photo" + maxIndex);
                    group.insertBefore(item, addBtn);
                    bindWidget(item.querySelector(".photo-widget"));
                    if (maxIndex >= 6) addBtn.remove();
                });
            }

            bindAll(group);
        });
    }

    /* =========================
       Widget binding
    ========================= */

    function bindWidget(widget) {
        var key = widget.getAttribute("data-photo-key");
        if (!key) return;

        var preview = widget.querySelector(".photo-widget-preview");
        var thumb = widget.querySelector(".photo-widget-thumb");
        var captureGroup = widget.querySelector(".photo-widget-capture-group");
        var inputs = widget.querySelectorAll(".photo-widget-input");
        var deleteBtn = widget.querySelector(".photo-widget-delete");

        // Charger miniature existante
        loadThumbnail(key).then(function (dataUrl) {
            if (dataUrl) {
                thumb.src = dataUrl;
                preview.classList.remove("hidden");
                captureGroup.classList.add("hidden");
            }
        });

        // Capture (appareil photo) / upload (galerie) — deux entrées, même traitement
        inputs.forEach(function (input) {
            input.addEventListener("change", function () {
                var file = input.files[0];
                if (!file) return;

                Promise.all([
                    resizeImage(file, MAX_WIDTH, JPEG_QUALITY),
                    generateThumbnail(file)
                ]).then(function (results) {
                    var compressedBlob = results[0];
                    var thumbnailUrl = results[1];

                    return savePhoto(key, compressedBlob, thumbnailUrl).then(function () {
                        thumb.src = thumbnailUrl;
                        preview.classList.remove("hidden");
                        captureGroup.classList.add("hidden");
                    });
                });
            });
        });

        // Suppression
        deleteBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            deletePhoto(key).then(function () {
                thumb.src = "";
                preview.classList.add("hidden");
                captureGroup.classList.remove("hidden");
                inputs.forEach(function (input) { input.value = ""; });
            });
        });
    }

    function bindAll(container) {
        var root = container || document;
        var widgets = root.querySelectorAll(".photo-widget");
        widgets.forEach(function (w) { bindWidget(w); });
        var multiGroups = root.querySelectorAll(".multi-photo-widget[data-base-key]");
        multiGroups.forEach(function (g) {
            if (!g.childElementCount) renderMultiPhotoSlots(g);
        });
    }

    /* =========================
       Page init helper
    ========================= */

    // Remplace tous les <div class="photo-slot" data-photo-field="xxx">
    // par un vrai widget avec la clé complète module_numero_field
    // Unités de clim : une zone pour l'unité extérieure, une pour l'intérieure
    // (rôles clim_ue / clim_ui dans le nom des photos exportées), plusieurs
    // photos possibles dans chacune. Les anciennes fiches ont leurs photos sous
    // le rôle unique "clim" : tant qu'il en reste une, on l'affiche à part pour
    // qu'elle reste visible et supprimable.
    var MULTI_PHOTO_FIELDS = { clim_ue: true, clim_ui: true };

    function showLegacyClimPhotos(slot, moduleId, numero) {
        var legacyKey = moduleId + "_" + numero + "_clim";
        getAllPhotos().then(function (photos) {
            var hasLegacy = photos.some(function (p) {
                return p.key === legacyKey || p.key.indexOf(legacyKey + "_photo") === 0;
            });
            if (!hasLegacy) return;
            var block = document.createElement("div");
            block.className = "field-group";
            block.innerHTML = '<label>Photos de clim déjà prises (ancienne saisie)</label>' + createMultiPhotoWidget(legacyKey);
            slot.parentNode.parentNode.insertBefore(block, slot.parentNode);
            bindAll(block);
        });
    }

    function initPage(moduleId, numero) {
        var slots = document.querySelectorAll(".photo-slot[data-photo-field]");
        slots.forEach(function (slot) {
            var field = slot.getAttribute("data-photo-field");
            var key = moduleId + "_" + numero + "_" + field;
            slot.innerHTML = MULTI_PHOTO_FIELDS[field] ? createMultiPhotoWidget(key) : createPhotoWidget(key);
            if (field === "clim_ue") showLegacyClimPhotos(slot, moduleId, numero);
        });
        // Bind les widgets statiques
        bindAll();
    }

    /* =========================
       API publique
    ========================= */

    return {
        openDB: openDB,
        createPhotoWidget: createPhotoWidget,
        createMultiPhotoWidget: createMultiPhotoWidget,
        bindWidget: bindWidget,
        bindAll: bindAll,
        initPage: initPage,
        savePhoto: savePhoto,
        loadThumbnail: loadThumbnail,
        deletePhoto: deletePhoto,
        renamePhotoKey: renamePhotoKey,
        deletePhotosByPrefix: deletePhotosByPrefix,
        archivePhotosForBuilding: archivePhotosForBuilding,
        restorePhotosForBuilding: restorePhotosForBuilding,
        getArchivedPhotosForBuilding: getArchivedPhotosForBuilding,
        deleteArchivedPhotosForBuilding: deleteArchivedPhotosForBuilding,
        clearPhotos: clearPhotos,
        clearAllPhotosAndArchive: clearAllPhotosAndArchive,
        exportAllPhotoRecords: exportAllPhotoRecords,
        importAllPhotoRecords: importAllPhotoRecords,
        putPhotoRecords: putPhotoRecords,
        putArchivedPhoto: putArchivedPhoto,
        generateThumbnail: generateThumbnail,
        getArchivedPhoto: getArchivedPhoto,
        deleteArchivedPhoto: deleteArchivedPhoto,
        resizeImage: resizeImage
    };

})();

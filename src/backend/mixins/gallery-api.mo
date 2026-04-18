import GalleryLib "../lib/gallery";
import List "mo:core/List";

mixin (
  albums : List.List<GalleryLib.GalleryAlbum>,
  photos : List.List<GalleryLib.GalleryPhoto>,
  albumsCounter : List.List<Nat>,
  photosCounter : List.List<Nat>
) {
  public query func listAlbums() : async [GalleryLib.GalleryAlbum] {
    GalleryLib.listAlbums(albums);
  };

  public query func getAlbum(id : Nat) : async ?GalleryLib.GalleryAlbum {
    GalleryLib.getAlbum(albums, id);
  };

  public func addAlbum(
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    coverImageUrl : Text,
  ) : async GalleryLib.GalleryAlbum {
    let nextId = switch (albumsCounter.first()) { case (?n) n; case null 1 };
    let added = GalleryLib.addAlbum(albums, nextId, nameEn, nameHi, namePa, descriptionEn, descriptionHi, descriptionPa, coverImageUrl);
    albumsCounter.clear();
    albumsCounter.add(nextId + 1);
    added;
  };

  public func updateAlbum(
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    coverImageUrl : Text,
  ) : async Bool {
    GalleryLib.updateAlbum(albums, id, nameEn, nameHi, namePa, descriptionEn, descriptionHi, descriptionPa, coverImageUrl);
  };

  public func deleteAlbum(id : Nat) : async Bool {
    GalleryLib.deleteAlbum(albums, id);
  };

  public query func listPhotos() : async [GalleryLib.GalleryPhoto] {
    GalleryLib.listPhotos(photos);
  };

  public query func listPhotosByAlbum(albumId : Nat) : async [GalleryLib.GalleryPhoto] {
    GalleryLib.listPhotosByAlbum(photos, albumId);
  };

  public query func getPhoto(id : Nat) : async ?GalleryLib.GalleryPhoto {
    GalleryLib.getPhoto(photos, id);
  };

  public func addPhoto(
    albumId : Nat,
    imageUrl : Text,
    captionEn : Text,
    captionHi : Text,
    captionPa : Text,
  ) : async GalleryLib.GalleryPhoto {
    let nextId = switch (photosCounter.first()) { case (?n) n; case null 1 };
    let added = GalleryLib.addPhoto(photos, nextId, albumId, imageUrl, captionEn, captionHi, captionPa);
    photosCounter.clear();
    photosCounter.add(nextId + 1);
    added;
  };

  public func updatePhoto(
    id : Nat,
    albumId : Nat,
    imageUrl : Text,
    captionEn : Text,
    captionHi : Text,
    captionPa : Text,
  ) : async Bool {
    GalleryLib.updatePhoto(photos, id, albumId, imageUrl, captionEn, captionHi, captionPa);
  };

  public func deletePhoto(id : Nat) : async Bool {
    GalleryLib.deletePhoto(photos, id);
  };
};

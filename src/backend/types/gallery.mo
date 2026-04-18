import Common "common";

module {
  public type GalleryAlbum = {
    id : Common.Id;
    nameEn : Text;
    nameHi : Text;
    namePa : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    coverImageUrl : Text;
  };

  public type GalleryPhoto = {
    id : Common.Id;
    albumId : Common.Id;
    imageUrl : Text;
    captionEn : Text;
    captionHi : Text;
    captionPa : Text;
  };
};

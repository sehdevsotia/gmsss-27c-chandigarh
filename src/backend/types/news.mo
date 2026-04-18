import Common "common";

module {
  public type NewsItem = {
    id : Common.Id;
    titleEn : Text;
    titleHi : Text;
    titlePa : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    date : Common.Timestamp;
    isPublished : Bool;
  };
};

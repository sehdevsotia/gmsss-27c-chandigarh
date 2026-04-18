import Common "common";

module {
  public type Event = {
    id : Common.Id;
    titleEn : Text;
    titleHi : Text;
    titlePa : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    date : Common.Timestamp;
    status : Text; // "upcoming" or "past"
    imageUrl : ?Text;
  };
};

module {
  public type ELibraryResource = {
    id : Nat;
    nameEn : Text;
    nameHi : Text;
    namePa : Text;
    url : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    enabled : Bool;
  };

  public type ELibraryPortal = {
    var name : Text;
    var url : Text;
  };
};

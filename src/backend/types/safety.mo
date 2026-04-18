module {
  public type SafetyDocument = {
    id : Nat;
    titleEn : Text;
    titleHi : Text;
    titlePa : Text;
    url : Text;
    enabled : Bool;
    order : Nat;
    year : ?Text;
  };
};

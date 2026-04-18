import Common "common";

module {
  public type CbseLink = {
    id : Common.Id;
    title : Text;
    url : Text;
    description : Text;
    order : Nat;
  };
};

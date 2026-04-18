import Common "common";

module {
  public type StaffMember = {
    id : Common.Id;
    nameEn : Text;
    nameHi : Text;
    namePa : Text;
    designationEn : Text;
    designationHi : Text;
    designationPa : Text;
    subjectEn : Text;
    subjectHi : Text;
    subjectPa : Text;
    photoUrl : Text;
    order : Nat;
  };
};

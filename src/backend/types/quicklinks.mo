module {
  // Clubs
  public type Club = {
    id : Nat;
    nameEn : Text;
    nameHi : Text;
    namePa : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    photo1Url : Text;
    photo2Url : Text;
    order : Nat;
  };

  // NSS
  public type NssInfo = {
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    photo1Url : Text;
    photo2Url : Text;
  };

  // Guide (Scout & Guide)
  public type GuideInfo = {
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    photo1Url : Text;
    photo2Url : Text;
  };

  // Mandatory Public Disclosure
  public type DisclosureDoc = {
    id : Nat;
    docLabelEn : Text;
    docLabelHi : Text;
    docLabelPa : Text;
    pdfUrl : Text;
    order : Nat;
  };

  // Cluster Head
  public type ClusterSchool = {
    id : Nat;
    schoolName : Text;
    principalName : Text;
    contactNo : Text;
    order : Nat;
  };

  // Enrolment
  public type EnrolmentEntry = {
    id : Nat;
    className : Text;
    section : Text;
    boys : Nat;
    girls : Nat;
    total : Nat;
    order : Nat;
  };

  // Fee Structure
  public type FeeEntry = {
    id : Nat;
    class_ : Text;
    category : Text;
    amount : Nat;
    enabled : Bool;
  };

  // Quick Link Order (top-level tab ordering)
  public type QuickLinkOrder = {
    id : Text;
    tabLabel : Text;
    order : Nat;
    enabled : Bool;
  };

  // Miscellaneous link item
  public type MiscLink = {
    linkLabel : Text;
    url : Text;
  };

  // Miscellaneous section
  public type MiscellaneousInfo = {
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    links : [MiscLink];
  };
};

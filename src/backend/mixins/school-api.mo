import SchoolLib "../lib/school";
import List "mo:core/List";

mixin (
  schoolInfoStore : List.List<SchoolLib.SchoolInfo>,
  principalMessageStore : List.List<SchoolLib.PrincipalMessage>
) {
  public query func getSchoolInfo() : async SchoolLib.SchoolInfo {
    switch (schoolInfoStore.first()) {
      case (?info) info;
      case null SchoolLib.defaultSchoolInfo();
    };
  };

  public func updateSchoolInfo(
    name : Text,
    taglineEn : Text,
    taglineHi : Text,
    taglinePa : Text,
    address : Text,
    phone : Text,
    email : Text,
    aboutText : Text,
    visionEn : Text,
    visionHi : Text,
    visionPa : Text,
    missionEn : Text,
    missionHi : Text,
    missionPa : Text,
    achievementsEn : Text,
    achievementsHi : Text,
    achievementsPa : Text,
  ) : async () {
    let updated : SchoolLib.SchoolInfo = { name; taglineEn; taglineHi; taglinePa; address; phone; email; aboutText; visionEn; visionHi; visionPa; missionEn; missionHi; missionPa; achievementsEn; achievementsHi; achievementsPa };
    schoolInfoStore.clear();
    schoolInfoStore.add(updated);
  };

  public query func getPrincipalMessage() : async SchoolLib.PrincipalMessage {
    switch (principalMessageStore.first()) {
      case (?msg) msg;
      case null SchoolLib.defaultPrincipalMessage();
    };
  };

  public func updatePrincipalMessage(
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    designationEn : Text,
    designationHi : Text,
    designationPa : Text,
    messageEn : Text,
    messageHi : Text,
    messagePa : Text,
    photoUrl : Text,
  ) : async () {
    let updated : SchoolLib.PrincipalMessage = { nameEn; nameHi; namePa; designationEn; designationHi; designationPa; messageEn; messageHi; messagePa; photoUrl };
    principalMessageStore.clear();
    principalMessageStore.add(updated);
  };
};

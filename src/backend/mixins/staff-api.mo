import StaffLib "../lib/staff";
import List "mo:core/List";

mixin (
  staffMembers : List.List<StaffLib.StaffMember>,
  staffCounter : List.List<Nat>
) {
  public query func listStaff() : async [StaffLib.StaffMember] {
    StaffLib.listStaff(staffMembers);
  };

  public query func getStaffMember(id : Nat) : async ?StaffLib.StaffMember {
    StaffLib.getStaffMember(staffMembers, id);
  };

  public func addStaffMember(
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    designationEn : Text,
    designationHi : Text,
    designationPa : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    photoUrl : Text,
    order : Nat,
  ) : async StaffLib.StaffMember {
    let nextId = switch (staffCounter.first()) { case (?n) n; case null 1 };
    let added = StaffLib.addStaffMember(staffMembers, nextId, nameEn, nameHi, namePa, designationEn, designationHi, designationPa, subjectEn, subjectHi, subjectPa, photoUrl, order);
    staffCounter.clear();
    staffCounter.add(nextId + 1);
    added;
  };

  public func updateStaffMember(
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    designationEn : Text,
    designationHi : Text,
    designationPa : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    photoUrl : Text,
    order : Nat,
  ) : async Bool {
    StaffLib.updateStaffMember(staffMembers, id, nameEn, nameHi, namePa, designationEn, designationHi, designationPa, subjectEn, subjectHi, subjectPa, photoUrl, order);
  };

  public func deleteStaffMember(id : Nat) : async Bool {
    StaffLib.deleteStaffMember(staffMembers, id);
  };
};

import EnrolmentLib "../lib/enrolment";
import List "mo:core/List";

mixin (
  enrolmentEntries : List.List<EnrolmentLib.EnrolmentEntry>
) {
  public query func listEnrolment() : async [EnrolmentLib.EnrolmentEntry] {
    EnrolmentLib.listEnrolment(enrolmentEntries);
  };

  public func updateEnrolmentEntry(id : Nat, className : Text, section : Text, boys : Nat, girls : Nat, total : Nat) : async Bool {
    EnrolmentLib.updateEnrolmentEntry(enrolmentEntries, id, className, section, boys, girls, total);
  };
};

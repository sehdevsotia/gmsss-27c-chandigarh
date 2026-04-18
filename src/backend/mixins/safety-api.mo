import SafetyLib "../lib/safety";
import List "mo:core/List";

mixin (
  safetyDocs : List.List<SafetyLib.SafetyDocument>,
  safetyCounter : List.List<Nat>,
) {
  public query func listSafetyDocs() : async [SafetyLib.SafetyDocument] {
    SafetyLib.listSafetyDocs(safetyDocs);
  };

  public func addSafetyDoc(titleEn : Text, titleHi : Text, titlePa : Text, url : Text, enabled : Bool, order : Nat, year : Text) : async SafetyLib.SafetyDocument {
    SafetyLib.addSafetyDoc(safetyDocs, safetyCounter, titleEn, titleHi, titlePa, url, enabled, order, year);
  };

  public func updateSafetyDoc(id : Nat, titleEn : Text, titleHi : Text, titlePa : Text, url : Text, enabled : Bool, order : Nat, year : Text) : async Bool {
    SafetyLib.updateSafetyDoc(safetyDocs, id, titleEn, titleHi, titlePa, url, enabled, order, year);
  };

  public func deleteSafetyDoc(id : Nat) : async Bool {
    SafetyLib.deleteSafetyDoc(safetyDocs, id);
  };
};

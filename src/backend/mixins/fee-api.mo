import FeeLib "../lib/fee";
import List "mo:core/List";

mixin (
  feeEntries : List.List<FeeLib.FeeEntry>
) {
  public query func listFeeEntries() : async [FeeLib.FeeEntry] {
    FeeLib.listFeeEntries(feeEntries);
  };

  public func updateFeeEntry(id : Nat, amount : Nat, enabled : Bool) : async Bool {
    FeeLib.updateFeeEntry(feeEntries, id, amount, enabled);
  };
};

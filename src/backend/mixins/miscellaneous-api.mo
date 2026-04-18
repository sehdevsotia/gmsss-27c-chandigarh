import MiscellaneousLib "../lib/miscellaneous";
import List "mo:core/List";

mixin (
  miscStore : List.List<MiscellaneousLib.MiscellaneousInfo>
) {
  public query func getMiscellaneous() : async MiscellaneousLib.MiscellaneousInfo {
    MiscellaneousLib.getMiscellaneous(miscStore);
  };

  public func updateMiscellaneous(
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    links : [MiscellaneousLib.MiscLink],
  ) : async () {
    MiscellaneousLib.updateMiscellaneous(miscStore, descriptionEn, descriptionHi, descriptionPa, links);
  };
};

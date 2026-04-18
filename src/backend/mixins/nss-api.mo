import NssLib "../lib/nss";
import List "mo:core/List";

mixin (
  nssStore : List.List<NssLib.NssInfo>
) {
  public query func getNssInfo() : async NssLib.NssInfo {
    NssLib.getNssInfo(nssStore);
  };

  public func updateNssInfo(descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, photo1Url : Text, photo2Url : Text) : async () {
    NssLib.updateNssInfo(nssStore, descriptionEn, descriptionHi, descriptionPa, photo1Url, photo2Url);
  };
};

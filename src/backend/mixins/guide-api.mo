import GuideLib "../lib/guide";
import List "mo:core/List";

mixin (
  guideStore : List.List<GuideLib.GuideInfo>
) {
  public query func getGuideInfo() : async GuideLib.GuideInfo {
    GuideLib.getGuideInfo(guideStore);
  };

  public func updateGuideInfo(descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, photo1Url : Text, photo2Url : Text) : async () {
    GuideLib.updateGuideInfo(guideStore, descriptionEn, descriptionHi, descriptionPa, photo1Url, photo2Url);
  };
};

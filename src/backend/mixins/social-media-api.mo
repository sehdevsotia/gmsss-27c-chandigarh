import SocialMediaLib "../lib/social-media";
import List "mo:core/List";

mixin (socialMediaLinks : List.List<SocialMediaLib.SocialMediaLink>) {

  public query func getSocialMediaLinks() : async [SocialMediaLib.SocialMediaLink] {
    socialMediaLinks.toArray();
  };

  public func updateSocialMediaLinks(links : [SocialMediaLib.SocialMediaLink]) : async () {
    socialMediaLinks.clear();
    for (link in links.vals()) {
      socialMediaLinks.add(link);
    };
  };
};

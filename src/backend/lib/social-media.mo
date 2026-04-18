import SocialMediaTypes "../types/social-media";

module {
  public type SocialMediaLink = SocialMediaTypes.SocialMediaLink;

  public func defaultLinks() : [SocialMediaLink] {
    [
      { platform = "instagram"; url = "https://www.instagram.com/gmsss27c_chandigarh"; displayName = "Instagram" },
      { platform = "youtube";   url = "https://youtube.com/@gmsss-27cchd85?si=l2TB8HSSokb02PlZ"; displayName = "YouTube" },
      { platform = "facebook";  url = "https://www.facebook.com/gmsss27cchandigarh"; displayName = "Facebook" },
      { platform = "x";         url = "https://x.com/gmsss27chd"; displayName = "X" },
    ];
  };
};

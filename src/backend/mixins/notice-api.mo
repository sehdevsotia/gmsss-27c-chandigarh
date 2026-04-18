import NoticeLib "../lib/notice";
import List "mo:core/List";

mixin (
  noticeStore : List.List<NoticeLib.Notice>,
) {
  public query func getNotice() : async NoticeLib.NoticeShared {
    NoticeLib.getNotice(noticeStore);
  };

  public func updateNotice(
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    contentEn : Text,
    contentHi : Text,
    contentPa : Text,
    fontSize : Text,
    fontColor : Text,
    isBold : Bool,
    isItalic : Bool,
    isUnderline : Bool,
    imageUrl : ?Text,
    canvasSize : Text,
    fontFamily : Text,
    textAlign : Text,
  ) : async NoticeLib.NoticeShared {
    NoticeLib.updateNotice(noticeStore, titleEn, titleHi, titlePa, contentEn, contentHi, contentPa, fontSize, fontColor, isBold, isItalic, isUnderline, imageUrl, canvasSize, fontFamily, textAlign, "2024-01-01T00:00:00Z");
  };

  public func setNoticeEnabled(enabled : Bool) : async NoticeLib.NoticeShared {
    NoticeLib.setNoticeEnabled(noticeStore, enabled, "2024-01-01T00:00:00Z");
  };
};

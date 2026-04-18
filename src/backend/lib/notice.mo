import NoticeTypes "../types/notice";
import List "mo:core/List";

module {
  public type Notice = NoticeTypes.Notice;

  public type NoticeShared = {
    id : Nat;
    titleEn : Text;
    titleHi : Text;
    titlePa : Text;
    contentEn : Text;
    contentHi : Text;
    contentPa : Text;
    isEnabled : Bool;
    createdAt : Text;
    updatedAt : Text;
    fontSize : Text;
    fontColor : Text;
    isBold : Bool;
    isItalic : Bool;
    isUnderline : Bool;
    imageUrl : ?Text;
    canvasSize : Text;
    fontFamily : Text;
    textAlign : Text;
  };

  public func defaultNotice() : Notice {
    {
      var id = 1;
      var titleEn = "School Notice";
      var titleHi = "विद्यालय सूचना";
      var titlePa = "ਸਕੂਲ ਸੂਚਨਾ";
      var contentEn = "";
      var contentHi = "";
      var contentPa = "";
      var isEnabled = false;
      var createdAt = "2024-01-01T00:00:00Z";
      var updatedAt = "2024-01-01T00:00:00Z";
      var fontSize = ?("large");
      var fontColor = ?("#1a1a1a");
      var isBold = ?(true);
      var isItalic = ?(false);
      var isUnderline = ?(false);
      var imageUrl = null;
      var canvasSize = "medium";
      var fontFamily = "sans-serif";
      var textAlign = "left";
    };
  };

  public func toShared(n : Notice) : NoticeShared {
    {
      id = n.id;
      titleEn = n.titleEn;
      titleHi = n.titleHi;
      titlePa = n.titlePa;
      contentEn = n.contentEn;
      contentHi = n.contentHi;
      contentPa = n.contentPa;
      isEnabled = n.isEnabled;
      createdAt = n.createdAt;
      updatedAt = n.updatedAt;
      fontSize = switch (n.fontSize) { case (?v) v; case null "large" };
      fontColor = switch (n.fontColor) { case (?v) v; case null "#1a1a1a" };
      isBold = switch (n.isBold) { case (?v) v; case null true };
      isItalic = switch (n.isItalic) { case (?v) v; case null false };
      isUnderline = switch (n.isUnderline) { case (?v) v; case null false };
      imageUrl = n.imageUrl;
      canvasSize = n.canvasSize;
      fontFamily = n.fontFamily;
      textAlign = n.textAlign;
    };
  };

  public func getNotice(store : List.List<Notice>) : NoticeShared {
    switch (store.first()) {
      case (?n) toShared(n);
      case null toShared(defaultNotice());
    };
  };

  public func updateNotice(
    store : List.List<Notice>,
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
    now : Text,
  ) : NoticeShared {
    switch (store.first()) {
      case (?n) {
        n.titleEn := titleEn;
        n.titleHi := titleHi;
        n.titlePa := titlePa;
        n.contentEn := contentEn;
        n.contentHi := contentHi;
        n.contentPa := contentPa;
        n.fontSize := ?(fontSize);
        n.fontColor := ?(fontColor);
        n.isBold := ?(isBold);
        n.isItalic := ?(isItalic);
        n.isUnderline := ?(isUnderline);
        n.imageUrl := imageUrl;
        n.canvasSize := canvasSize;
        n.fontFamily := fontFamily;
        n.textAlign := textAlign;
        n.updatedAt := now;
        toShared(n);
      };
      case null {
        let n = defaultNotice();
        n.titleEn := titleEn;
        n.titleHi := titleHi;
        n.titlePa := titlePa;
        n.contentEn := contentEn;
        n.contentHi := contentHi;
        n.contentPa := contentPa;
        n.fontSize := ?(fontSize);
        n.fontColor := ?(fontColor);
        n.isBold := ?(isBold);
        n.isItalic := ?(isItalic);
        n.isUnderline := ?(isUnderline);
        n.imageUrl := imageUrl;
        n.canvasSize := canvasSize;
        n.fontFamily := fontFamily;
        n.textAlign := textAlign;
        n.updatedAt := now;
        store.add(n);
        toShared(n);
      };
    };
  };

  public func setNoticeEnabled(store : List.List<Notice>, enabled : Bool, now : Text) : NoticeShared {
    switch (store.first()) {
      case (?n) {
        n.isEnabled := enabled;
        n.updatedAt := now;
        toShared(n);
      };
      case null {
        let n = defaultNotice();
        n.isEnabled := enabled;
        n.updatedAt := now;
        store.add(n);
        toShared(n);
      };
    };
  };
};

import List "mo:core/List";

module {
  // Old Notice type (from previous version — no imageUrl, canvasSize, fontFamily, textAlign)
  type OldNotice = {
    var id : Nat;
    var titleEn : Text;
    var titleHi : Text;
    var titlePa : Text;
    var contentEn : Text;
    var contentHi : Text;
    var contentPa : Text;
    var isEnabled : Bool;
    var createdAt : Text;
    var updatedAt : Text;
    var fontSize : ?Text;
    var fontColor : ?Text;
    var isBold : ?Bool;
    var isItalic : ?Bool;
    var isUnderline : ?Bool;
  };

  // New Notice type (with added fields)
  type NewNotice = {
    var id : Nat;
    var titleEn : Text;
    var titleHi : Text;
    var titlePa : Text;
    var contentEn : Text;
    var contentHi : Text;
    var contentPa : Text;
    var isEnabled : Bool;
    var createdAt : Text;
    var updatedAt : Text;
    var fontSize : ?Text;
    var fontColor : ?Text;
    var isBold : ?Bool;
    var isItalic : ?Bool;
    var isUnderline : ?Bool;
    var imageUrl : ?Text;
    var canvasSize : Text;
    var fontFamily : Text;
    var textAlign : Text;
  };

  type OldActor = {
    noticeStore : List.List<OldNotice>;
  };

  type NewActor = {
    noticeStore : List.List<NewNotice>;
  };

  public func run(old : OldActor) : NewActor {
    let noticeStore = old.noticeStore.map<OldNotice, NewNotice>(
      func(n) {
        {
          var id = n.id;
          var titleEn = n.titleEn;
          var titleHi = n.titleHi;
          var titlePa = n.titlePa;
          var contentEn = n.contentEn;
          var contentHi = n.contentHi;
          var contentPa = n.contentPa;
          var isEnabled = n.isEnabled;
          var createdAt = n.createdAt;
          var updatedAt = n.updatedAt;
          var fontSize = n.fontSize;
          var fontColor = n.fontColor;
          var isBold = n.isBold;
          var isItalic = n.isItalic;
          var isUnderline = n.isUnderline;
          var imageUrl = null;
          var canvasSize = "medium";
          var fontFamily = "sans-serif";
          var textAlign = "left";
        }
      }
    );
    { noticeStore };
  };
};

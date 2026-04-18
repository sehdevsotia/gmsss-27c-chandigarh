module {
  public type Notice = {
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
};

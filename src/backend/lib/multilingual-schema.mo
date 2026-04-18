import Runtime "mo:core/Runtime";
import Types "../types/multilingual-schema";

module {
  public type LangKey = Types.LangKey;

  /// Resolve a translatable triple to the requested language.
  public func resolve(en : Text, hi : Text, pa : Text, lang : LangKey) : Text {
    Runtime.trap("not implemented");
  };

  /// Parse a language string ("en", "hi", "pa") into a LangKey.
  /// Defaults to #en for unrecognised inputs.
  public func fromText(lang : Text) : LangKey {
    Runtime.trap("not implemented");
  };
};

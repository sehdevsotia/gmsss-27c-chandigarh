import Runtime "mo:core/Runtime";
import Types "../types/multilingual-schema";

// No actor-level state is needed for the multilingual schema mixin.
// Language resolution is a pure utility — no stable fields required.
mixin () {
  /// Resolve a translatable triple for the given language code.
  /// lang: "en" | "hi" | "pa"
  public query func resolveText(en : Text, hi : Text, pa : Text, lang : Text) : async Text {
    Runtime.trap("not implemented");
  };
};

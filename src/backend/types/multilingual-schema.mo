// Multilingual schema helpers — shared utilities for EN/HI/PA language resolution.
// This module provides a lightweight LangKey variant and a resolver helper
// so consumers can pick the correct language field without duplicating switch logic.
module {
  /// Supported display languages.
  public type LangKey = {
    #en;
    #hi;
    #pa;
  };

  /// Resolve one of three language variants based on a LangKey.
  /// Falls back to `en` for any unknown/missing value.
  public func pick(en : Text, hi : Text, pa : Text, lang : LangKey) : Text {
    switch lang {
      case (#en) en;
      case (#hi) hi;
      case (#pa) pa;
    };
  };
};

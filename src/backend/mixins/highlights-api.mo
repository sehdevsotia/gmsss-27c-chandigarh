import HighlightsLib "../lib/highlights";
import List "mo:core/List";

mixin (
  highlights : List.List<HighlightsLib.Highlight>
) {
  public query func getHighlights() : async [HighlightsLib.Highlight] {
    HighlightsLib.listHighlights(highlights);
  };

  public func addHighlight(
    id : Text,
    icon : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    valueEn : Text,
    valueHi : Text,
    valuePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    order : Nat,
  ) : async HighlightsLib.Highlight {
    HighlightsLib.addHighlight(highlights, id, icon, titleEn, titleHi, titlePa, valueEn, valueHi, valuePa, descriptionEn, descriptionHi, descriptionPa, order);
  };

  public func updateHighlight(
    id : Text,
    icon : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    valueEn : Text,
    valueHi : Text,
    valuePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    order : Nat,
  ) : async Bool {
    HighlightsLib.updateHighlight(highlights, id, icon, titleEn, titleHi, titlePa, valueEn, valueHi, valuePa, descriptionEn, descriptionHi, descriptionPa, order);
  };

  public func deleteHighlight(id : Text) : async Bool {
    HighlightsLib.deleteHighlight(highlights, id);
  };

  public func reorderHighlights(orders : [(Text, Nat)]) : async () {
    HighlightsLib.reorderHighlights(highlights, orders);
  };
};

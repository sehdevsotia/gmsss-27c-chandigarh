import DisclosureLib "../lib/disclosure";
import List "mo:core/List";

mixin (
  disclosureDocs : List.List<DisclosureLib.DisclosureDoc>
) {
  public query func listDisclosureDocs() : async [DisclosureLib.DisclosureDoc] {
    DisclosureLib.listDisclosureDocs(disclosureDocs);
  };

  public func updateDisclosureDoc(id : Nat, docLabelEn : Text, docLabelHi : Text, docLabelPa : Text, pdfUrl : Text) : async Bool {
    DisclosureLib.updateDisclosureDoc(disclosureDocs, id, docLabelEn, docLabelHi, docLabelPa, pdfUrl);
  };
};

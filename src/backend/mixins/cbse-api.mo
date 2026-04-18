import CbseLib "../lib/cbse";
import List "mo:core/List";

mixin (
  cbseLinks : List.List<CbseLib.CbseLink>,
  cbseCounter : List.List<Nat>
) {
  public query func listCbseLinks() : async [CbseLib.CbseLink] {
    CbseLib.listLinks(cbseLinks);
  };

  public query func getCbseLink(id : Nat) : async ?CbseLib.CbseLink {
    CbseLib.getCbseLink(cbseLinks, id);
  };

  public func addCbseLink(link : CbseLib.CbseLink) : async CbseLib.CbseLink {
    let nextId = switch (cbseCounter.first()) { case (?n) n; case null 1 };
    let added = CbseLib.addCbseLink(cbseLinks, nextId, link);
    cbseCounter.clear();
    cbseCounter.add(nextId + 1);
    added;
  };

  public func updateCbseLink(link : CbseLib.CbseLink) : async Bool {
    CbseLib.updateCbseLink(cbseLinks, link);
  };

  public func deleteCbseLink(id : Nat) : async Bool {
    CbseLib.deleteCbseLink(cbseLinks, id);
  };
};

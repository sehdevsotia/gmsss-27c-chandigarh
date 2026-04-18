import QuickLinkOrderLib "../lib/quicklinkorder";
import List "mo:core/List";

mixin (
  quickLinkOrders : List.List<QuickLinkOrderLib.QuickLinkOrder>
) {
  public query func getQuickLinkOrders() : async [QuickLinkOrderLib.QuickLinkOrder] {
    QuickLinkOrderLib.listQuickLinkOrders(quickLinkOrders);
  };

  public func updateQuickLinkOrder(id : Text, order : Nat) : async Bool {
    QuickLinkOrderLib.updateQuickLinkOrder(quickLinkOrders, id, order);
  };

  public func setQuickLinkEnabled(id : Text, enabled : Bool) : async Bool {
    QuickLinkOrderLib.setQuickLinkEnabled(quickLinkOrders, id, enabled);
  };
};

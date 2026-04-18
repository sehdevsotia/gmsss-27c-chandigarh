import VisitorsLib "../lib/visitors";
import List "mo:core/List";

mixin (
  visitorCounter : List.List<Nat>,
) {
  public func incrementAndGetVisitors() : async Nat {
    VisitorsLib.incrementAndGet(visitorCounter);
  };

  public query func getVisitorCount() : async Nat {
    VisitorsLib.getCount(visitorCounter);
  };
};

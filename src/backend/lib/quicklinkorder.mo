import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type QuickLinkOrder = QuickLinksTypes.QuickLinkOrder;

  public func listQuickLinkOrders(orders : List.List<QuickLinkOrder>) : [QuickLinkOrder] {
    orders.toArray();
  };

  public func updateQuickLinkOrder(orders : List.List<QuickLinkOrder>, id : Text, order : Nat) : Bool {
    var found = false;
    orders.mapInPlace(
      func(q) {
        if (q.id == id) {
          found := true;
          { q with order = order };
        } else {
          q;
        };
      }
    );
    found;
  };

  public func setQuickLinkEnabled(orders : List.List<QuickLinkOrder>, id : Text, enabled : Bool) : Bool {
    var found = false;
    orders.mapInPlace(
      func(q) {
        if (q.id == id) {
          found := true;
          { q with enabled = enabled };
        } else {
          q;
        };
      }
    );
    found;
  };

  public func defaultQuickLinkOrders() : [QuickLinkOrder] {
    [
      { id = "emagazine";    tabLabel = "E-Magazine";                  order = 1;  enabled = true },
      { id = "infrastructure"; tabLabel = "School Infrastructure";     order = 2;  enabled = true },
      { id = "safety";       tabLabel = "School Safety Pledge";        order = 3;  enabled = true },
      { id = "clubs";        tabLabel = "Clubs";                       order = 4;  enabled = true },
      { id = "nss";          tabLabel = "NSS";                         order = 5;  enabled = true },
      { id = "guide";        tabLabel = "Guide";                       order = 6;  enabled = true },
      { id = "enrolment";    tabLabel = "School Enrolment";            order = 7;  enabled = true },
      { id = "clusterhead";  tabLabel = "School as Cluster Head";      order = 8;  enabled = true },
      { id = "disclosure";   tabLabel = "Mandatory Public Disclosure";  order = 9;  enabled = true },
      { id = "feestructure"; tabLabel = "Fee Structure";               order = 10; enabled = true },
      { id = "elibrary";     tabLabel = "E-Library";                   order = 11; enabled = true },
      { id = "miscellaneous"; tabLabel = "Miscellaneous";              order = 12; enabled = true },
      { id = "contact";      tabLabel = "Contact Us";                  order = 13; enabled = true },
    ];
  };
};

import List "mo:core/List";

module {
  public let INITIAL_COUNT : Nat = 5000;

  public func incrementAndGet(counter : List.List<Nat>) : Nat {
    let current = switch (counter.first()) {
      case (?n) n;
      case null INITIAL_COUNT;
    };
    let next = current + 1;
    counter.clear();
    counter.add(next);
    next;
  };

  public func getCount(counter : List.List<Nat>) : Nat {
    switch (counter.first()) {
      case (?n) n;
      case null INITIAL_COUNT;
    };
  };
};

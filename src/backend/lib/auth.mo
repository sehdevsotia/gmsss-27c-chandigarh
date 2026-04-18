import List "mo:core/List";

module {
  public type Credentials = {
    var username : Text;
    var password : Text;
  };

  public func defaultCredentials() : Credentials {
    { var username = "admin"; var password = "admin123" };
  };

  public func verifyAdmin(credentials : List.List<Credentials>, username : Text, password : Text) : Bool {
    switch (credentials.first()) {
      case (?creds) { username == creds.username and password == creds.password };
      case null { false };
    };
  };

  public func changePassword(credentials : List.List<Credentials>, currentPassword : Text, newUsername : Text, newPassword : Text) : Bool {
    switch (credentials.first()) {
      case (?creds) {
        if (creds.password != currentPassword) { return false };
        creds.username := newUsername;
        creds.password := newPassword;
        true;
      };
      case null { false };
    };
  };
};

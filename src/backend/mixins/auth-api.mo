import AuthLib "../lib/auth";
import List "mo:core/List";

mixin (credentials : List.List<AuthLib.Credentials>) {
  public query func verifyAdmin(username : Text, password : Text) : async Bool {
    AuthLib.verifyAdmin(credentials, username, password);
  };

  public func changeAdminPassword(currentPassword : Text, newUsername : Text, newPassword : Text) : async Bool {
    AuthLib.changePassword(credentials, currentPassword, newUsername, newPassword);
  };
};

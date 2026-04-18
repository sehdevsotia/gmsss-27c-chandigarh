import NewsLib "../lib/news";
import List "mo:core/List";

mixin (
  newsItems : List.List<NewsLib.NewsItem>,
  newsCounter : List.List<Nat>
) {
  public query func listNews() : async [NewsLib.NewsItem] {
    NewsLib.listNews(newsItems);
  };

  public query func getNewsItem(id : Nat) : async ?NewsLib.NewsItem {
    NewsLib.getNewsItem(newsItems, id);
  };

  public func addNewsItem(
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    isPublished : Bool,
  ) : async NewsLib.NewsItem {
    let nextId = switch (newsCounter.first()) { case (?n) n; case null 1 };
    let added = NewsLib.addNewsItem(newsItems, nextId, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, date, isPublished);
    newsCounter.clear();
    newsCounter.add(nextId + 1);
    added;
  };

  public func updateNewsItem(
    id : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    isPublished : Bool,
  ) : async Bool {
    NewsLib.updateNewsItem(newsItems, id, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, date, isPublished);
  };

  public func deleteNewsItem(id : Nat) : async Bool {
    NewsLib.deleteNewsItem(newsItems, id);
  };
};

class APIFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            // this will match the keyword anywhere in the product name
            $regex: this.queryStr.keyword,
            $options: "i", // case insensitive search
          },
        }
      : {};
    console.log(keyword);
    this.query = this.query.find({ ...keyword });
    return this;
  }

  filter() {
    const queryCopy = { ...this.queryStr };

    // remove fields from queryStr
    const removeFields = ["page", "keyword", "limit"];
    removeFields.forEach((el) => delete queryCopy[el]);

    // advance filter for price rating etc
    let queryStr = JSON.stringify(queryCopy);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);

    console.log(queryStr);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  pagination(resPerPage) {
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resPerPage * (currentPage - 1);

    this.query = this.query.skip(skip).limit(resPerPage);
    return this;
  }
}

module.exports = APIFeatures;

import { useState, useEffect } from "react";

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [newsPerPage] = useState(6); // Number of news articles per page

  useEffect(() => {
    const fetchNews = async () => {
      try {
        // Using a more reliable endpoint with current date
        const today = new Date();
        const dateString = today.toISOString().split('T')[0];
        
        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&apiKey=70e47c542c5c42c5917f4202dbcb20ee`
        );
        
        if (!response.ok) {
          throw new Error(`Failed to fetch news: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.status === "error") {
          throw new Error(data.message || "News API error");
        }
        
        setNews(data.articles.slice(0, 12)); // Limit to 12 articles
      } catch (error) {
        console.error("Error fetching news:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNews();
  }, []);

  // Pagination logic
  const indexOfLastNews = currentPage * newsPerPage;
  const indexOfFirstNews = indexOfLastNews - newsPerPage;
  const currentNews = news.slice(indexOfFirstNews, indexOfLastNews);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Latest News</h2>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            <span className="ml-4 text-gray-600">Loading news...</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
            <p className="font-bold">Error loading news</p>
            <p>{error}</p>
            <p className="mt-2">Please try again later or contact support.</p>
          </div>
        )}

        {/* News Articles */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentNews.length > 0 ? (
                currentNews.map((article, index) => (
                  <div
                    key={index}
                    className="border p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 bg-white hover:bg-gray-50"
                  >
                    {/* Article Image with fallback */}
                    <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                      {article.urlToImage ? (
                        <img
                          src={article.urlToImage}
                          alt={article.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          No Image Available
                        </div>
                      )}
                    </div>

                    {/* Article Title */}
                    <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                      {article.title || "No title available"}
                    </h3>

                    {/* Article Description */}
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.description || "No description available"}
                    </p>

                    {/* Read More Link */}
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition duration-300"
                    >
                      Read more
                    </a>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-10">
                  <p className="text-xl text-gray-600">No news articles found.</p>
                  <p className="text-gray-500 mt-2">Please check back later.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {news.length > newsPerPage && (
              <div className="flex justify-center mt-8 space-x-2">
                {Array.from(
                  { length: Math.ceil(news.length / newsPerPage) },
                  (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => paginate(i + 1)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        currentPage === i + 1
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                      } transition duration-300`}
                    >
                      {i + 1}
                    </button>
                  )
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
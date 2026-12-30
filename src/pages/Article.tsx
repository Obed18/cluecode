import React from "react";
import { useParams } from "react-router-dom";
import "../styles/global.css";
import Navbar from "../components/Navbar";
import ArticleHero from "../components/ArticleHero";
import ArticleSection from "../components/ArticleSection";
import { Blog } from "../components/ArticleSection";
import blogPosts from "../data/blogData";

const Article: React.FC = () => {
  const { id } = useParams<{ id?: string }>();

  const blog: Blog | undefined = blogPosts.find(
    (post) => post.id === id
  );

  return (
    <div className="article-div">
      <Navbar />
      {blog ? (
        <>
          <ArticleHero article={blog} />
          <ArticleSection blog={blog} />
        </>
      ) : (
        <main style={{ padding: "2rem", textAlign: "center" }}>
          <h1>Article not found</h1>
          <p>We could not find the article you requested.</p>
        </main>
      )}
    </div>
  );
};

export default Article;

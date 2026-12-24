
import React from "react";
import "../styles/ArticleHero.css";
import { BlogPost } from "../data/blogData";
import { blogPosts as blogSectionPosts } from "../data/content";
import { images } from "../data/images";

interface Props {
  article: Pick<BlogPost, "id" | "category" | "title" | "author" | "date" | "readTime">;
}

const ArticleHero: React.FC<Props> = ({ article }) => {
  const coverImage =
    article.id === "iot-room-temperature-web-server"
      ? "/images/Hero6.jpeg"
      : (() => {
          const blogPost = blogSectionPosts.find((post) => post.id === article.id);
          return blogPost ? images.blog[blogPost.image] : "/images/Hero6.jpeg";
        })();

  return (
    <section className="article-hero">
      <img
        src={coverImage}
        alt={article.title}
        className="article-hero-image"
      />

      <div className="article-hero-overlay">
        <span className="article-badge">
          {article.category}
        </span>

        <h1>{article.title}</h1>

        <div className="article-meta">
          <span>{article.author}</span>
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </section>
  );
};

export default ArticleHero;

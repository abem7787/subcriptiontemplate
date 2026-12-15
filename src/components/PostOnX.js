import { Button } from "reactstrap";
import { X_HANDLE } from "data/site";
import { xShareUrl } from "utils/xShare";

export default function PostOnX({ article, className = "" }) {
  return (
    <Button
      className={className}
      color="default"
      href={xShareUrl(article)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Post “${article.title}” on X from ${X_HANDLE}`}
    >
      <i className="fab fa-x-twitter mr-2" />
      Post on X
    </Button>
  );
}

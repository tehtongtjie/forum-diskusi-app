import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthorInfo from '../components/AuthorInfo';
import CommentForm from '../components/CommentForm';
import CommentItem from '../components/CommentItem';
import HtmlContent from '../components/HtmlContent';
import Loading from '../components/Loading';
import VoteButtons from '../components/VoteButtons';
import { addComment, fetchThreadDetail } from '../states/threadDetailSlice';
import { toggleCommentVote, toggleThreadVote } from '../states/voteSlice';

export default function DetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const {
    thread, status, error, isCommenting, commentError,
  } = useSelector((state) => state.threadDetail);

  useEffect(() => {
    dispatch(fetchThreadDetail(id));
  }, [dispatch, id]);

  const handleComment = async (content) => {
    const result = await dispatch(addComment({ threadId: id, content }));
    return addComment.fulfilled.match(result);
  };

  // Pengguna yang belum login diarahkan ke halaman Masuk, lalu kembali ke sini.
  const handleVote = (action) => {
    if (user) dispatch(action);
    else navigate('/login', { state: { from: `/threads/${id}` } });
  };

  if (status === 'failed') {
    return <p className="message error" role="alert">{`Gagal memuat diskusi: ${error}`}</p>;
  }
  if (!thread || thread.id !== id) return <Loading />;

  return (
    <>
      <article className="thread-detail">
        <p className="category">{`#${thread.category}`}</p>
        <h1>{thread.title}</h1>
        <AuthorInfo
          name={thread.owner.name}
          avatar={thread.owner.avatar}
          createdAt={thread.createdAt}
        />
        <HtmlContent html={thread.body} />
        <VoteButtons
          upVotesBy={thread.upVotesBy}
          downVotesBy={thread.downVotesBy}
          userId={user?.id}
          onVote={(direction) => handleVote(toggleThreadVote(thread, direction))}
        />
      </article>

      <section>
        <h2>{`Komentar (${thread.comments.length})`}</h2>
        {commentError && <p className="message error" role="alert">{commentError}</p>}
        {user ? (
          <CommentForm onSubmit={handleComment} isSubmitting={isCommenting} />
        ) : (
          <p>
            <Link to="/login" state={{ from: `/threads/${id}` }}>Masuk</Link>
            {' untuk menulis komentar.'}
          </p>
        )}
        {thread.comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            userId={user?.id}
            onVote={(direction) => handleVote(toggleCommentVote(id, comment, direction))}
          />
        ))}
      </section>
    </>
  );
}

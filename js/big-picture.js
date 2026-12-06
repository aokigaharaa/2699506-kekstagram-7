const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const commentsCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const COMMENTS_PER_PORTION = 5;

let currentComments = [];
let shownCommentsCount = 0;

const renderComments = () => {
  const fragment = document.createDocumentFragment();
  const commentsToShow = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PORTION);

  commentsToShow.forEach(({ avatar, name, message }) => {
    const comment = document.createElement('li');
    comment.classList.add('social__comment');

    const picture = document.createElement('img');
    picture.classList.add('social__picture');
    picture.src = avatar;
    picture.alt = name;
    picture.width = 35;
    picture.height = 35;

    const text = document.createElement('p');
    text.classList.add('social__text');
    text.textContent = message;

    comment.append(picture, text);
    fragment.append(comment);
  });

  commentsList.append(fragment);
  shownCommentsCount += commentsToShow.length;
  commentsCountBlock.firstChild.textContent = `${shownCommentsCount} из `;
  commentsCount.textContent = currentComments.length;
  commentsLoader.classList.toggle('hidden', shownCommentsCount >= currentComments.length);
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  caption.textContent = photo.description;
  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsList.replaceChildren();

  commentsCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  renderComments();
};

closeButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

export { openBigPicture };

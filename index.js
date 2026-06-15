const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

for (i = 0; i <= posts.length; i++) {
  const mainContainerEl = document.getElementById("main-container");
  const newHTML = `<div class="post-group">
          <img
            src="${posts[i].avatar}"
            alt="A photo of Vincent van Gogh"
            class="poster-avatar"
          />
          <div class="poster-info">
            <p class="poster-name">
              <span>${posts[i].name}}</span><br />${posts[i].location}
            </p>
          </div>
        </div>

        <img
          src="${posts[i].post}"
          alt="A self-portrait of Vincent van Gogh"
          class="post-img"
        />
        <div class="icon-group">
          <img
            src="images/icon-heart.png"
            alt="An icon heart for liking"
            class="icon-img"
          />
          <img
            src="images/icon-comment.png"
            alt="An icon speech bubble for commenting"
            class="icon-img"
          />
          <img
            src="images/icon-dm.png"
            alt="A paperplane icon for direct messaging"
            class="icon-img"
          />
        </div>
        <div class="other-info">
          <p class="likes"><span>${posts[i].likes}</span> likes</p>
          <p class="status">
            <span>${posts[i].username}</span>${posts[i].comment}
          </p>
        </div>`;

  mainContainerEl.insertAdjacentHTML("beforeend", newHTML);
}

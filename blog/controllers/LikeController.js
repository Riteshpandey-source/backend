const Post = require('../models/postModel');
const Like = require('../models/likeModel');

// business logic
exports.LikePost = async (req, res) => {
  try {
    // fetch data from request body
    const { post, user } = req.body;

    // create a new like object and insert in Db
    const like = new Like({ post, user });

    // save the new like into the database
    const savedLike = await like.save();

    // find the post by id and update its likes array
    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $push: { Likes: savedLike._id } },
      { new: true }
    )
      .populate('likes')
      .exec();

    res.json({
      success: true,
      post: updatedPost,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Error in liking post',
      error: error.message,
    });
  }
};

//unlike a post
exports.unlikePost = async (req, res) => {
    try {
        const { post, user } = req.body;
        // find and delete the like
        const deletedLike = await Like.findOneAndDelete({ post, user });

        // find the post by id and update its likes array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $pull: { Likes: deletedLike._id } },
            { new: true }
        )
            .populate('Likes')
            .exec();

        res.json({
            success: true,
            post: updatedPost,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Error in unliking post',
            error: error.message,
        });
    }
};


exports.dummyLink = (req, res) => {
  res.send('This is a dummy link');
};

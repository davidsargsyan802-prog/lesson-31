class PostService {
    constructor(model) {
        this.model = model;
    }

    async getPosts() {
        return await this.model.posts.find().populate('user').sort({ createdAt: -1 });
    }

    async createPost(data) {
        return await this.model.posts.create(data);
    }

    async openPost(postId, userId) {
        const post = await this.model.posts.findById(postId);
        
        if (!post) throw new Error("Post not found");
        
        const alreadyViewed = post.viewedBy.some(
            id => id.toString() === userId
        );
    
        if (!alreadyViewed) {
            post.viewedBy.push(userId);
            await post.save();
        }
    
        return post;
    }

}

module.exports = PostService;
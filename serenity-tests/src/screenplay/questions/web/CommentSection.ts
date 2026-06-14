import { By, PageElement } from '@serenity-js/web';

export const CommentSection = {
  commentField: () =>
    PageElement.located(By.css('textarea[placeholder="Write a comment..."]')).describedAs('comment body field'),

  postCommentButton: () =>
    PageElement.located(By.css('.comment-form button.btn-primary')).describedAs('post comment button'),

  firstDeleteButton: () =>
    PageElement.located(By.css('.card .card-footer button.btn-outline-secondary')).describedAs('comment delete button'),
};

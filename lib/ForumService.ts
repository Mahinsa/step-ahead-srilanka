import { Amplify } from "aws-amplify";
import {
  getCurrentUser,
  fetchUserAttributes,
  signIn,
  signUp,
  confirmSignUp,
  signOut,
  fetchAuthSession,
} from "aws-amplify/auth";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID!,
      userPoolClientId: process.env.NEXT_PUBLIC_APP_CLIENT_ID!,
      identityPoolId: process.env.NEXT_PUBLIC_IDENTITY_POOL_ID!,
      allowGuestAccess: true,
    },
  },
});

const getDDB = async () => {
  const session = await fetchAuthSession();
  const client = new DynamoDBClient({
    region: process.env.NEXT_PUBLIC_AWS_REGION,
    credentials: session.credentials,
  });
  return DynamoDBDocumentClient.from(client);
};

export const ForumService = {
  // --- AUTH ---
  async register(email: string, pword: string, nick: string) {
    return await signUp({
      username: email,
      password: pword,
      options: { userAttributes: { email, nickname: nick } },
    });
  },
  async login(email: string, pword: string) {
    return await signIn({ username: email, password: pword });
  },
  // async logout() {
  //   await signOut();
  // },
  async logout() {
    try {
      await signOut();
    } catch (err) {
      console.error("Sign out error:", err);
      await signOut({ global: false });
    }
  },
  async confirmRegistration(email: string, code: string) {
    return await confirmSignUp({ username: email, confirmationCode: code });
  },
  async checkAuth() {
    try {
      const { userId } = await getCurrentUser();
      const attrs = await fetchUserAttributes();
      return { id: userId, name: attrs.nickname || "User" };
    } catch {
      return null;
    }
  },

  // --- POSTS (FIXED FOR GSI) ---
  async createPost(title: string, user: any) {
    const ddb = await getDDB();
    const item = {
      post_id: uuidv4(),
      entity_type: "POST", // This must match your GSI Partition Key
      title,
      user_name: user.name,
      timestamp: Date.now(), // Number type
    };
    await ddb.send(new PutCommand({ TableName: "Forum_Posts", Item: item }));
    return item;
  },

  async getPosts() {
    const ddb = await getDDB();
    const res = await ddb.send(
      new QueryCommand({
        TableName: "Forum_Posts",
        IndexName: "PostsByTime", // Ensure this exists in AWS
        KeyConditionExpression: "entity_type = :t",
        ExpressionAttributeValues: { ":t": "POST" },
        ScanIndexForward: false,
      }),
    );
    return res.Items || [];
  },

  // --- COMMENTS ---
  async addComment(postId: string, content: string, user: any) {
    const ddb = await getDDB();
    const item = {
      post_id: postId,
      comment_id: uuidv4(),
      content,
      user_name: user.name,
      timestamp: Date.now(),
    };
    await ddb.send(new PutCommand({ TableName: "Forum_Comments", Item: item }));
    return item;
  },

  async getComments(postId: string) {
    const ddb = await getDDB();
    const res = await ddb.send(
      new QueryCommand({
        TableName: "Forum_Comments",
        KeyConditionExpression: "post_id = :pid",
        ExpressionAttributeValues: { ":pid": postId },
      }),
    );
    return res.Items || [];
  },
};

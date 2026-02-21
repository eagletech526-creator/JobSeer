import PostJobForm from "@/components/features/job/PostJobForm";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import React from "react";

const PostJob = () => {
  return (
    <Card>
      <CardContent>
        <PostJobForm />
      </CardContent>
      <CardFooter />
    </Card>
  );
};

export default PostJob;

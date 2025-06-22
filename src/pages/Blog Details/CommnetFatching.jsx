import React, { use } from 'react';
import AllComments from './AllComments';

const CommnetFatching = ({commentsPromise}) => {

    const commentsInfo = use(commentsPromise); 

    return (
        <div>
            <AllComments commentsInfo={commentsInfo}></AllComments>
        </div>
    );
};

export default CommnetFatching;
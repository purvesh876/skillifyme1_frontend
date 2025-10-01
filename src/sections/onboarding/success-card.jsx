import React from 'react';

import { Button, Typography } from '@mui/material'
import {CopyToClipboard} from 'react-copy-to-clipboard';

const SuccessCard = ({ handleCopyId, fullName, email, userId, packagePlan }) => {
  return (
    <div>
        <Typography variant='h5' >
            You have successfully enrolled for the course <br /><br /> {packagePlan}. <br /> <br /> Please take a screenshot of this and keep the id with you.
        </Typography>
        <br /><br />
        <Typography variant='h6' >
            Registered ID: {userId}
        </Typography>
        <br /><br />
        <Typography variant='subtitle1' >
            We've also email you the same 💌.
            Incase if you have lost the ID please contact to the admin with your registered mobile number or email.
        </Typography>

        <br /><br />
        <CopyToClipboard text={userId}
          onCopy={handleCopyId}>
            <Button fullWidth variant='contained' color="inherit" size="large">
                Copy User Id
            </Button>
        </CopyToClipboard>
    </div>
  )
}

export default SuccessCard
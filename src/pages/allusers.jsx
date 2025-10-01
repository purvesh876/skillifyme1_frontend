import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { API_SERVICE } from 'src/config';


const AllUsers = () => {
    const [searchParams] = useSearchParams();
    const isAdmin = searchParams.get('admint');

    const [users, setusers] = useState([]);
    const [isLoading, setisLoading] = useState(true);

    useEffect(() => {
        getAllUsers();
    }, []);

    const getAllUsers = async () => {
        setisLoading(true);
        if (isAdmin) {
            const response = await fetch(`${API_SERVICE}/api/v1/main/registeredusers/getallusersregistered/yes`);
            const referalData = await response.json();

            if (referalData?.status) {
                console.log(referalData?.data);
                setusers(referalData?.data);
                setisLoading(false);
            }
        } else {
            const response = await fetch(`${API_SERVICE}/api/v1/main/registeredusers/getallusersregistered/no`);
            const referalData = await response.json();

            if (referalData?.status) {
                console.log(referalData?.data);
                setusers(referalData?.data);
                setisLoading(false);
            }
        }
    }

    function containsMachineLearning(str) {
        return str.toLowerCase().includes("machine learning");
    }

    function containsDataStructure(str) {
        return str.toLowerCase().includes("data structure");
    }

    function containsCloudComputing(str) {
        return str.toLowerCase().includes("cloud computing");
    }
    
    function getArrayLength(arr) {
        return arr.length;
    }

    return (
        <>
        {
            isLoading ? (
                <>
                    Loading...
                </>
            ) : (
                <>
                    <h2>Total: {getArrayLength(users)}</h2>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead>
                            <TableRow>
                                <TableCell>Full Name</TableCell>
                                <TableCell align="center">Email</TableCell>
                                <TableCell align="center">Phone</TableCell>
                                <TableCell align="center">Institute</TableCell>
                                <TableCell align="center">Package</TableCell>
                                <TableCell align="center">Course</TableCell>
                                <TableCell align="center">Referal Code</TableCell>
                                <TableCell align="center">Ambassador ID</TableCell>
                            </TableRow>
                            </TableHead>
                            <TableBody>
                                {
                                    users.map((item) => {
                                        return (
                                            <TableRow
                                                key={item?._id}
                                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                            >
                                                <TableCell component="th" scope="row">
                                                    {item?.fullName}
                                                </TableCell>
                                                <TableCell align="center">{item?.email}</TableCell>
                                                <TableCell align="center">{item?.phone}</TableCell>
                                                <TableCell align="center">{item?.institutionName}</TableCell>
                                                <TableCell align="center">
                                                    {item?.packagePlan}
                                                    <br />
                                                    {
                                                        containsMachineLearning(item?.packagePlan) ? <b>ML Mode: { item?.mlmode }<br /></b> : ""
                                                    }

                                                    {
                                                        containsDataStructure(item?.packagePlan) ? <b>DSA Mode: { item?.dsamode }<br /></b> : ""
                                                    }

                                                    {
                                                        containsCloudComputing(item?.packagePlan) ? <b>CS Mode:{ item?.ccsmode }<br /></b> : ""
                                                    }
                                                </TableCell>
                                                <TableCell align="center">{item?.course}</TableCell>
                                                <TableCell align="center">{item?.referalCode}</TableCell>
                                                <TableCell align="center">{item?.ambasadorId}</TableCell>
                                            </TableRow>
                                        )
                                    })
                                }
                                
                            </TableBody>
                        </Table>
                    </TableContainer>
                </>
            )
        }
            
        </>
    )
}

export default AllUsers
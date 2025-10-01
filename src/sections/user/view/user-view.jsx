import { useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';


import { users } from 'src/_mock/user';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

import TableNoData from '../table-no-data';
import UserTableRow from '../user-table-row';
import UserTableHead from '../user-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../user-table-toolbar';
import { emptyRows, applyFilter, getComparator } from '../utils';
import { TableCell, TableHead, TableRow, TextField } from '@mui/material';
import { API_SERVICE } from 'src/config';
import axios from 'axios';

// ----------------------------------------------------------------------

export default function UserPage() {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setfullName("");
    setemail("");
    setpayout(0);
  };

  const [order, setOrder] = useState('asc');

  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');
  const [isLoading, setisLoading] = useState(true);

  const [fullName, setfullName] = useState('');
  const [email, setemail] = useState('');
  const [payout, setpayout] = useState(0);


  const [filterName, setFilterName] = useState('');
  const [allambassador, setallambassador] = useState([]);

  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    getAllAmbassador();
  }, []);
  

  const handleSort = (event, id) => {
    const isAsc = orderBy === id && order === 'asc';
    if (id !== '') {
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    }
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = users.map((n) => n.name);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }
    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleFilterByName = (event) => {
    setPage(0);
    setFilterName(event.target.value);
  };

  const dataFiltered = applyFilter({
    inputData: allambassador,
    comparator: getComparator(order, orderBy),
    filterName,
  });

  const notFound = !allambassador.length && !!filterName;

  const submitAmbasador = async () => {
    const data = {
        fullName,
        email,
        payout
    };
    const result = await axios.post(`${API_SERVICE}/api/v1/main/ambassador/create`, data);

    if ( result.data.status ) {
      alert("Successfully Added");
      
      handleClose();
      getAllAmbassador();
    }

  }

  const getAllAmbassador = async () => {
    setisLoading(true);
    const response = await fetch(`${API_SERVICE}/api/v1/main/ambassador/getallambassador`);
    const referalData = await response.json();
    if (referalData?.status) {
      console.log(referalData?.data);
      setallambassador(referalData?.data);
      setisLoading(false);
    }
  }

  const [openAmbasador, setOpenAmbasador] = useState(false);
  const [openAmbasadorLoading, setOpenAmbasadorLoading] = useState(false);
  const [ambasadorDeatils, setambasadorDeatils] = useState([]);

  const handleClickOpenAmbasador = async (publicId) => {
    setOpenAmbasadorLoading(true);
    const response = await fetch(`${API_SERVICE}/api/v1/main/ambassador/getallambassadorpayout/${publicId}`);
    const referalData = await response.json();
    
    if (referalData?.status) {
      console.log(referalData?.data);

      setambasadorDeatils(referalData?.data);

      setOpenAmbasadorLoading(false);
    }

    setOpenAmbasador(true);
  };

  const handleCloseAmbasador = () => {
    setOpenAmbasador(false);
  };

  return (
    <>
      <Dialog
        open={openAmbasador}
        fullWidth
        maxWidth="lg"
        onClose={handleCloseAmbasador}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Ambasador View
        </DialogTitle>
          <DialogContent>

            {
              openAmbasadorLoading ? (
                <>
                  Loading...
                </>
              ) : (
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: "100%" }} aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell>Student Name</TableCell>
                        <TableCell align="center">Email</TableCell>
                        <TableCell align="center">Package</TableCell>
                        <TableCell align="center">Intitute Name</TableCell>
                        <TableCell align="center">Payout</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {ambasadorDeatils.map((row) => (
                        <TableRow
                          key={row?._id}
                          sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                          <TableCell component="th" scope="row">
                            {row?.fullName}
                          </TableCell>
                          <TableCell align="center">{row?.email}</TableCell>
                          <TableCell align="center">{row?.packagePlan}</TableCell>
                          <TableCell align="center">{row?.institutionName}</TableCell>
                          <TableCell align="center">Rs. {row?.ambasadorPayout}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )
            }
          </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAmbasador}>Close</Button>
        </DialogActions>
      </Dialog>



      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          New Ambassador
        </DialogTitle>
        <DialogContent>
          <TextField 
            variant='outlined'
            label="Full Name"
            fullWidth
            onChange={(e) => setfullName(e.target.value)}
            value={fullName}
            sx={{ mt: 2 }}
            type='text'
          />

          <TextField 
            variant='outlined'
            label="Email Address"
            onChange={(e) => setemail(e.target.value)}
            value={email}
            fullWidth
            sx={{ mt: 2 }}
            type='text'
          />

          <TextField 
            variant='outlined'
            label="Payout"
            onChange={(e) => setpayout(e.target.value)}
            value={payout}
            fullWidth
            sx={{ mt: 2 }}
            type='number'
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          <Button onClick={submitAmbasador} autoFocus>
            Submit
          </Button>
        </DialogActions>
      </Dialog>


      <Container>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
          <Typography variant="h4">Ambassadors</Typography>

          <Button onClick={handleClickOpen} variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />}>
            New Ambassador
          </Button>
        </Stack>

        {
          isLoading ? (
            <>Loading</>
          ) : (
            <Card>
              <UserTableToolbar
                numSelected={selected.length}
                filterName={filterName}
                onFilterName={handleFilterByName}
              />

              <Scrollbar>
                <TableContainer sx={{ overflow: 'unset' }}>
                  <Table sx={{ minWidth: 800 }}>
                    <UserTableHead
                      order={order}
                      orderBy={orderBy}
                      rowCount={allambassador.length}
                      numSelected={selected.length}
                      onRequestSort={handleSort}
                      onSelectAllClick={handleSelectAllClick}
                      headLabel={[
                        { id: 'name', label: 'Name' },
                        { id: 'email', label: 'Email' },
                        { id: 'pubicId', label: 'Public Id' },
                        { id: 'action', label: '' },
                      ]}
                    />
                    <TableBody>
                      {dataFiltered
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((row) => (
                          <UserTableRow
                            key={row.id}
                            name={row.fullName}
                            email={row.email}
                            pubicId={row.pubicId}
                            handleClickOpenAmbasador={handleClickOpenAmbasador}
                          />
                        ))}

                      <TableEmptyRows
                        height={77}
                        emptyRows={emptyRows(page, rowsPerPage, allambassador.length)}
                      />

                      {notFound && <TableNoData query={filterName} />}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Scrollbar>

              <TablePagination
                page={page}
                component="div"
                count={allambassador.length}
                rowsPerPage={rowsPerPage}
                onPageChange={handleChangePage}
                rowsPerPageOptions={[5, 10, 25]}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Card>
          )
        }

        
      </Container>
    </>
  );
}

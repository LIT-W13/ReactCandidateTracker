import React, { useState } from 'react';
import { produce } from 'immer';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCandidateCounts } from '../CandidateCountsContext';

const AddCandidate = () => {
    const [candidate, setCandidate] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        notes: ''
    });
    const { updateCandidateCounts } = useCandidateCounts();

    const navigate = useNavigate();

    const onTextChange = e => {
        const nextState = produce(candidate, draft => {
            draft[e.target.name] = e.target.value;
        });
        setCandidate(nextState);
    }

    const onFormSubmit = async e => {
        e.preventDefault();
        await axios.post('/api/candidates/add', candidate);
        await updateCandidateCounts();
        navigate('/');
    }

    const { firstName, lastName, email, phoneNumber, notes } = candidate;

    return (
        <div className="row" style={{ marginTop: 20 }}>
            <div className="col-md-6 offset-md-3">
                <div className="card card-body bg-light">
                    <h4>Add Candidate</h4>
                    <form onSubmit={onFormSubmit}>
                        <input type="text" value={firstName} onChange={onTextChange} name="firstName" placeholder="First Name" className="form-control" />
                        <br />
                        <input type="text" value={lastName} onChange={onTextChange} name="lastName" placeholder="Last Name" className="form-control" />
                        <br />
                        <input type="email" value={email} onChange={onTextChange} name="email" placeholder="Email" className="form-control" />
                        <br />
                        <input type="text" value={phoneNumber} onChange={onTextChange} name="phoneNumber" placeholder="Phone Number" className="form-control" />
                        <br />
                        <textarea rows="5" value={notes} onChange={onTextChange} className="form-control" name="notes"></textarea>
                        <br />
                        <button className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )

}

export default AddCandidate;
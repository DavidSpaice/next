"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { NewItem, WarrantyType } from "@/types";
import { getPartsWarrantyYears } from "@/app/warranty/surgeProtector";

function MidDesk() {

    const [serialNumber, setSerialNumber] = useState('');
    const [warrantyData, setWarrantyData] = useState<WarrantyType | null>();
    const [filteredModel, setFilteredModel] = useState<string | null>(null);
    const [error, setError] = useState("");

    const handleSearch = async () => {
        try {
            const response = await fetch('https://airtek-warranty.onrender.com/warranties/search-warranty', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ serialNumber }),
            });

            console.log(response);


            if (!response.ok) {
                // console.log(serialNumber);
                setError('Warranty not found');
                setWarrantyData(null);
                return;
            }

            const data = await response.json();
            console.log(data);

            setWarrantyData(data);
            setError("");

            const matchingItem = data.items.find((item: NewItem) => item.serialNumber.toLowerCase() === serialNumber.toLowerCase());

            if (matchingItem) {
                setFilteredModel(matchingItem.model);
                setError("");
            } else {
                setError("Model not found for the provided serial number");
                setFilteredModel(null); // Reset filtered model
            }

        } catch (error) {
            console.error('Error searching for warranty:', error);
            setError('An error occurred while searching for warranty');
            setWarrantyData(null);
        }
    };


    return (
        <div className='w-screen text-center sm:text-left flex flex-col justify-center items-center'>
            <h1 className='text-3xl font-semibold'>Search Warranty</h1>
            <br />
            <div>

                <input
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    className='border border-[#182c87] py-1 outline-none'
                    placeholder='Input Serial Number'
                />

                <button className='bg-[#182c87] px-3 py-1.5 text-white' onClick={handleSearch}>Search</button>
            </div>
            {error && <p className='text-red-700'>{error}</p>}
            {warrantyData && (
                <div>
                    <h2 className='text-xl font-semibold'>Warranty Information:</h2>
                    <br />
                    <h2 className='text-lg font-semibold'>Model Information:</h2>
                    <p><span className='text-lg font-semibold'>Model: </span>{filteredModel}</p> <p><span className='text-lg font-semibold'>Serial Number: </span>{serialNumber}</p>
                    <br />

                    <p><span className='text-lg font-semibold'>Owner Name: </span>{warrantyData.firstName} {warrantyData.lastName}</p>
                    <p> <span className='text-lg font-semibold'>Owner Address: </span>{warrantyData.streetAddress} {warrantyData.city}, {warrantyData.stateProvince} {warrantyData.country}, {warrantyData.postalCode}</p>
                    <p>  <span className='text-lg font-semibold'>Owner Phone: </span>{warrantyData.phone}</p>

                    <p>  <span className='text-lg font-semibold'>Owner Email: </span>{warrantyData.email}</p>
                    <br />
                    <p><span className='text-lg font-semibold'>Surge Protector Installed: </span>{warrantyData.surgeProtectorInstalled ? "Yes" : "No"}</p>
                    {warrantyData.surgeProtectorInstalled && (
                      <p><span className='text-lg font-semibold'>Surge Protector Serial Number: </span>{warrantyData.surgeProtectorSerialNumber || "N/A"}</p>
                    )}
                    <p><span className='text-lg font-semibold'>Parts Warranty: </span>{getPartsWarrantyYears(warrantyData.surgeProtectorInstalled, warrantyData.partsWarrantyYears)} years</p>
                    <br />
                    <span className='text-lg font-semibold'>Dealer Information: </span>
                    <p>{warrantyData.dealerName}</p>
                    <p>{warrantyData.dealerEmail}</p>
                    <p>{warrantyData.dealerPhone}</p>
                    <p>{warrantyData.dealerAddress}</p>
                </div>
            )}

            <div>
                <Link href="/warranty-management" className='border bg-[#182887] px-2  hover:text-gray-300 text-white'>Back</Link>
            </div>

        </div>
    );
}

export default MidDesk
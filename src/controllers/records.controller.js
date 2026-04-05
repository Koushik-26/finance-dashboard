import * as recordService from '../services/records.service.js';

export const getRecords = async (req, res) => {
  const { type, category, from, to } = req.query;
  const records = await recordService.getRecords({ type, category, from, to });
  res.render('records/index', { records, query: req.query });
};

export const getNewRecord = (req, res) => {
  res.render('records/new', { error: null });
};

export const postCreateRecord = async (req, res) => {
  const { amount, type, category, date, notes } = req.body;
  try {
    await recordService.createRecord({
      user_id: req.user.userId,
      amount, type, category, date, notes
    });
    res.redirect('/records');
  } catch (err) {
    res.render('records/new', { error: err.message });
  }
};

export const getEditRecord = async (req, res) => {
  const record = await recordService.getRecordById(req.params.id);
  if (!record) return res.status(404).send('Record not found');
  res.render('records/edit', { record, error: null });
};

export const postUpdateRecord = async (req, res) => {
  const { amount, type, category, date, notes } = req.body;
  try {
    await recordService.updateRecord(req.params.id, { amount, type, category, date, notes });
    res.redirect('/records');
  } catch (err) {
    const record = await recordService.getRecordById(req.params.id);
    res.render('records/edit', { record, error: err.message });
  }
};

export const postDeleteRecord = async (req, res) => {
  await recordService.softDeleteRecord(req.params.id);
  res.redirect('/records');
};
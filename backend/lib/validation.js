const { z } = require('zod');
const { AppError } = require('./errors');

const emptyToUndefined = (v) => (v === '' || v === null ? undefined : v);

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date of birth must be in YYYY-MM-DD format.')
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }, 'Date of birth is not a valid date.')
  .refine((s) => s >= '1800-01-01', 'Date of birth must be after 1800.')
  .refine((s) => s <= new Date().toISOString().slice(0, 10), 'Date of birth cannot be in the future.');

const timeString = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Time of birth must be in HH:MM format.');

const birthFields = {
  name: z.preprocess(emptyToUndefined, z.string().trim().max(100).optional()),
  dob: dateString,
  tob: z.preprocess(emptyToUndefined, timeString.optional()),
  pob: z.preprocess(emptyToUndefined, z.string().trim().max(200).optional()),
  lat: z.preprocess(emptyToUndefined, z.coerce.number().min(-90).max(90).optional()),
  lng: z.preprocess(emptyToUndefined, z.coerce.number().min(-180).max(180).optional()),
};

const birthSchema = z
  .object(birthFields)
  .refine((b) => b.pob || (b.lat !== undefined && b.lng !== undefined), {
    message: 'Place of birth is required.',
    path: ['pob'],
  });

const namedBirthSchema = z
  .object({ ...birthFields, name: z.string().trim().min(1, 'Name is required.').max(100) })
  .refine((b) => b.pob || (b.lat !== undefined && b.lng !== undefined), {
    message: 'Place of birth is required.',
    path: ['pob'],
  });

/** Parse `data` with `schema`, or throw a 400 with the first readable message. */
function parse(schema, data) {
  const result = schema.safeParse(data ?? {});
  if (!result.success) {
    const issue = result.error.issues[0];
    const message = issue.code === 'invalid_type' && issue.input === undefined
      ? `${issue.path.join('.') || 'Field'} is required.`
      : issue.message;
    throw new AppError(400, message, 'invalid_input');
  }
  return result.data;
}

module.exports = { z, parse, birthSchema, namedBirthSchema, dateString, timeString };

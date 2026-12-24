                          }`}
                        >
                          {member.status || 'Belum ada status'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-xs text-slate-400"
                    >
                      Belum ada data anggota.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-200 pt-5 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
          <p className="mt-1">
            Sistem Informasi Keanggotaan Digital
          </p>
        </footer>
      </div>
    </Shell>
  );
}
